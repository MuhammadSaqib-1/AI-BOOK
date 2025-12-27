import React, {type ReactNode} from 'react';
import OriginalRoot from '@theme-original/Root';
import ConversationalAgent from '../components/ConversationalAgent';

export default function Root(props: {children: ReactNode}): JSX.Element {
  return (
    <>
      <OriginalRoot {...props} />
      <ConversationalAgent />
    </>
  );
}