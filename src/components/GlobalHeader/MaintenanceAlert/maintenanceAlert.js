import { useEffect, useRef } from 'react';
import { usePersistState } from '@/Hooks/usePersistState';
import { formatMessage, getLocale } from 'umi'

// Configuração do IndexedDB
const DB_NAME = 'MaintenanceAlertDB';
const DB_VERSION = 1;
const STORE_NAME = 'equipmentsInMaintenance';

let db;

import {
  fetchMaintenceEquipments,
} from '@/pages/Maintenance/controls/MaintenanceMonitoring/services/api'

export const useMaintenanceAlert = () => {
  // Move usePersistState inside the hook
  const [soundAlert] = usePersistState(
    'apresentar alerta sonoro quando equipamento entrar manutenção',
    false
  );

  const timerRef = useRef(null);

  // Initialize DB function inside the hook
  const initDB = () => {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = (event) => {
        console.error('Erro ao abrir o banco de dados', event);
        reject('Erro ao abrir o banco de dados');
      };

      request.onsuccess = (event) => {
        db = event.target.result;
        resolve(db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'Tag' });
        }
      };
    });
  };

  // Add equipment function
  const addEquipmentToDB = (equipment) => {
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);

      const request = store.put(equipment);

      request.onsuccess = () => resolve();
      request.onerror = (event) => {
        console.error('Erro ao adicionar equipamento', event);
        reject();
      };
    });
  };

  // Remove equipment function
  const removeEquipmentFromDB = (Tag) => {
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);

      const request = store.delete(Tag);

      request.onsuccess = () => resolve();
      request.onerror = (event) => {
        console.error('Erro ao remover equipamento', event);
        reject();
      };
    });
  };

  // Get all equipment function
  const getAllEquipmentsFromDB = () => {
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);

      const request = store.getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = (event) => {
        console.error('Erro ao obter equipamentos', event);
        reject([]);
      };
    });
  };

  const speakAlert = (equipment) => {
    if ('speechSynthesis' in window && soundAlert) {
      const equipmentMsg = formatMessage({ id: 'maintenance.alert.message.equipment' });
      const occurrenceMsg = formatMessage({ id: 'maintenance.alert.message.occurrence' });

      const utterance = new SpeechSynthesisUtterance(`${equipmentMsg}, ${equipment.TAGPREFIXO}, ${equipment.TAGNUMERO}, ${occurrenceMsg} ${equipment.Ocorrencia}.`);
      
      utterance.lang = `${getLocale()}`;
      utterance.rate = 0.9; // Velocidade reduzida para melhor compreensão
      utterance.pitch = 1; // Tom normal
      
      speechSynthesis.speak(utterance);
      speechSynthesis.speak(utterance);
    }
  };

  const deveTocarAlerta = (dataHoraInicio, minutosLimite = 20) => {
    try {
      const dataInicio = new Date(dataHoraInicio);
      
      // Verifica se a data é válida
      if (isNaN(dataInicio.getTime())) {
        console.error('Data inválida:', dataHoraInicio);
        return false;
      }

      // Adiciona 3 horas à data de início
    const dataInicioAjustada = new Date(dataInicio.getTime() + (3 * 60 * 60 * 1000));
      
      const agora = new Date();
      const diferencaMs = agora.getTime() - dataInicioAjustada.getTime();
      const diferencaMinutos = diferencaMs / (1000 * 60);

         
      return diferencaMinutos < minutosLimite;
    } catch (error) {
      console.error('Erro ao verificar tempo do alerta:', error);
      return false;
    }
  };

  const checkMaintenanceEquipments = async () => {
    try {
      if (!soundAlert) return;

      const currentEquipments = await fetchMaintenceEquipments();
      const storedEquipments = await getAllEquipmentsFromDB();
      const storedTags = new Set(storedEquipments.map(eq => eq.Tag));


      // Verifica equipamentos novos em manutenção
      for (const equipment of currentEquipments) {
        if (!storedTags.has(equipment.Tag)) {

          if (soundAlert && deveTocarAlerta(equipment.DataHoraInicio) && equipment.OrigemOcorrencia == 'EMB/PLUS' ) {
            // if (soundAlert && equipment.OrigemOcorrencia == 'EMB/PLUS' ) {
           
            speakAlert(equipment);
          }
          await addEquipmentToDB(equipment);
        }
      }

      // Verifica equipamentos que saíram da manutenção
      const currentTags = new Set(currentEquipments.map(eq => eq.Tag));
      for (const storedEq of storedEquipments) {
        if (!currentTags.has(storedEq.Tag)) {
          await removeEquipmentFromDB(storedEq.Tag);
        }
      }
    } catch (error) {
      console.error('Erro ao verificar equipamentos em manutenção', error);
    }
  };

  useEffect(() => {
    const setup = async () => {
      await initDB();
      await checkMaintenanceEquipments();
      timerRef.current = setInterval(checkMaintenanceEquipments, 120000);
    };

    setup();

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [soundAlert]); // Changed from soundEnabled to soundAlert

  return null;
};
