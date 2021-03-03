import React from 'react';

export type MaterialIconValueType = { name: string; MaterialIcon: React.ElementType };

export type MaterialIconChangeType = (params: MaterialIconValueType) => void;
