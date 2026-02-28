import React from 'react';
import { styled } from '@superset-ui/core';
import Icons from '../../../../../../../components/Icons';

const Icon = styled(Icons.LoadingOutlined)`
  display: flex;
  align-self: center;
  justify-self: center;
`;

const SpinLoader = ({ size = 'l' }: { size?: 's' | 'm' | 'l' }) => (
  <Icon spin iconSize={size} />
);
export default SpinLoader;
