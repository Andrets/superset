/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import React from 'react';
import { MAX_LABEL_LENGTH } from '../../consts';

export interface AdaptiveHeaderLabelProps {
  label: string;
}

export default React.memo(function AdaptiveHeaderLabel({
  label,
}: AdaptiveHeaderLabelProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [isVertical, setIsVertical] = React.useState(false);

  React.useLayoutEffect(() => {
    if (!ref.current) return;

    const el = ref.current;
    const isOverflowing = label.length > MAX_LABEL_LENGTH;

    setIsVertical(isOverflowing);
  }, [label]);

  return (
    <span
      ref={ref}
      className={isVertical ? 'vertical-header' : 'horizontal-header'}
      style={{
        display: 'inline-block',
        maxWidth: '100%',
      }}
    >
      {label}
    </span>
  );
});
