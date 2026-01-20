import React from 'react';

export interface TabOptionsType {
  id:number,
  icon: React.ReactNode,
  name: string,
  key: string,
}

export interface BicycleInfo {
  id:number,
  name:string,
  brand: string,
  color: string,
  available: boolean,
  position: string,
}