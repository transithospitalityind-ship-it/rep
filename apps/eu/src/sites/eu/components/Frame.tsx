import type { ReactNode } from 'react';
import { EuNav, type EuNavKey } from './Nav';
import { EuMarginalia } from './Marginalia';
import { EuFooter } from './Footer';

/**
 * EuFrame — the shared page frame of TRANSIT in Europe:
 * navigation, marginalia rail, main landmark and footer on every route.
 */
export function EuFrame({
  active,
  rail,
  children,
}: {
  active: EuNavKey;
  rail: string;
  children: ReactNode;
}) {
  return (
    <div className="eu-frame">
      <EuNav active={active} />
      <EuMarginalia label={rail} />
      <main className="eu-main" id="eu-main">
        {children}
      </main>
      <EuFooter />
    </div>
  );
}

export default EuFrame;
