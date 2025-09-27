/* eslint-disable no-underscore-dangle */
/* eslint-disable jsx-a11y/label-has-for */
import * as React from 'react';
import { PureComponent } from 'react';

import CITIES from './historic.json';

export default class ControlPanel extends PureComponent {
  _renderButton = (city, index) => (
    <div key={`btn-${index}`} className="input">
      <input
        type="radio"
        name="city"
        id={`city-${index}`}
        defaultChecked={city.city === 'San Francisco'}
        onClick={() => this.props.onViewportChange(city)}
      />
      <label id={`city-${index}`} htmlFor={`city-${index}`}>
        {city.city}
      </label>
    </div>
  );

  render() {
    return (
      <div>
        <p>Historico de posicionamento.</p>
        <hr />

        {CITIES.filter(city => city.state === 'California').map(this._renderButton)}
        {CITIES.filter(city => city.state === 'California').map(this._renderButton)}
        {CITIES.filter(city => city.state === 'California').map(this._renderButton)}
        {CITIES.filter(city => city.state === 'California').map(this._renderButton)}
      </div>
    );
  }
}
