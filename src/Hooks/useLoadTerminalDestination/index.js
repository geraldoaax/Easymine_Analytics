import { useCallback, useEffect, useState } from 'react';
import { list } from './services/api';
import { MachineDestinationDestinatedType, MachineDestinationAvailableType } from './services/types';


/**
 * @param {MachineDestinationDestinatedType[]} machines
 * @returns {Array<MachineDestinationDestinatedType[]>}
 */
const groupByArea = (machines) => {

  /** @type {Record<string, MachineDestinationDestinatedType[]>} */
  const group = machines.reduce((acc, machine) => {
    if (machine.AreaID in acc) {
      acc[machine.AreaID].push(machine);
    } else {
      acc[machine.AreaID] = [machine];
    }
    return acc;
  }, {});

  const keys = Object.keys(group);

  /** @type {Array<MachineDestinationDestinatedType[]>} */
  let result = [];

  for (let i = 0; i < keys.length; i++) {
    result.push(group[keys[i]])
  }

  return result;
}


/**
 * @returns { {destinatedMachines: Array<MachineDestinationDestinatedType[]> , availableMachines: MachineDestinationAvailableType[]  } }
 */
export const useLoadTerminalDestination = () => {

  const [machineDestination, setMachineDestination] = useState({
    destinatedMachines: [],
    availableMachines: [],
  });


  const loadData = useCallback(async () => {
    try {
      const response = await list();

      if ('destinatedMachines' in response && 'availableMachines' in response) {
        setMachineDestination({
          destinatedMachines: groupByArea(response.destinatedMachines),
          availableMachines: response.availableMachines,
        });
      }

    } catch (error) {
      console.error(error);
    }
  }, []);


  useEffect(() => {
    loadData().catch(console.error);
  }, []);

  return [machineDestination, loadData];
}