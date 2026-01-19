import React from 'react'

export default function MyBike() {
  return (
    <div id="bikes-section" className="user-section">
      <div>
        <h3>我的自行车</h3>
        <button id="add-bike-btn" className="btn">+ 添加自行车</button>
      </div>
      <div id="bikes-list"></div>
    </div>
  )
}
