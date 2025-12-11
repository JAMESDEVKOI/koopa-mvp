'use client';
import React from 'react';
import { ScrollArea } from '@/modules/core/ui/scroll-area';
import { BreadcrumbItemProps, Breadcrumbs } from '../components/breadcrumbs';

export default function PageContainer({
  children,
  scrollable = false,
  breadcrumbItems = [],
}: {
  children: React.ReactNode;
  scrollable?: boolean;
  breadcrumbItems?: BreadcrumbItemProps[];
}) {
  return (
    <>
      {scrollable ? (
        <ScrollArea className="min-h-[calc(100dvh-250px)]">
          <div className="h-full p-4 md:px-8">
            <div className="space-y-4">
              <Breadcrumbs items={breadcrumbItems} />

              {children}
            </div>
          </div>
        </ScrollArea>
      ) : (
        <div className="h-full p-4 md:px-8">
          <div className="space-y-4">
            <Breadcrumbs items={breadcrumbItems} />

            {children}
          </div>
        </div>
      )}
    </>
  );
}
