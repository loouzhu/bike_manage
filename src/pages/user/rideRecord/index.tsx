import React from 'react'

export default function RideRecord() {
  return (
    <div id="rides-section" className="user-section">
      <h3>骑行记录
        <button id="add-ride-btn" className="btn">+ 添加记录</button>
      </h3>
      <div id="rides-list"></div>
    </div>
  )
}
