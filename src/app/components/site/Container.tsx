import type {ReactNode} from 'react';
import {cn} from '@/app/lib/cn';

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export default function Container({children, className}: ContainerProps) {
  return (
    <div className={cn('mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10', className)}>
      {children}
    </div>
  );
}
