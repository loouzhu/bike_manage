import React from 'react'

export default function RideStart() {
  return (
    <div id="start-ride-section" className="user-section">
      <h3>开始骑行</h3>
      <div id="locations-list"></div>
      <select id="bike-select" >
          <option value="">选择自行车</option>
      </select>
      <button id="start-ride-btn" className="btn" disabled>开始骑行</button>
      <div id="active-ride">
        <p>骑行中...</p>
        <div id="ride-timer">00:00:00</div>
        <select id="end-location-select">
            <option value="">选择结束位置</option>
        </select>
        <button id="end-ride-btn" className="btn">结束骑行</button>
      </div>
    </div>
  )
}
