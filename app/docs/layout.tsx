import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { baseOptions } from '@/lib/layout.shared';

/** The docs shell: a full-width top bar with the product tabs (Devices, AgentOS, Cloud) and a sidebar per product. */
export default function Layout({ children }: LayoutProps<'/docs'>) {
  const { nav, ...base } = baseOptions();
  return (
    <DocsLayout tree={source.getPageTree()} {...base} nav={{ ...nav, mode: 'top' }} tabMode="navbar">
      {children}
    </DocsLayout>
  );
}
