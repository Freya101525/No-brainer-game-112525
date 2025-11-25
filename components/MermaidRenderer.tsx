import React, { useEffect, useRef, useState } from 'react';

interface MermaidRendererProps {
  chart: string;
}

declare global {
  interface Window {
    mermaid: any;
  }
}

export const MermaidRenderer: React.FC<MermaidRendererProps> = ({ chart }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>('');

  useEffect(() => {
    const renderChart = async () => {
      if (window.mermaid && containerRef.current && chart) {
        try {
          window.mermaid.initialize({ startOnLoad: true, theme: 'default', securityLevel: 'loose' });
          const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
          const { svg } = await window.mermaid.render(id, chart);
          setSvg(svg);
        } catch (error) {
          console.error("Mermaid render error:", error);
          setSvg('<div class="text-red-500">Error rendering chart</div>');
        }
      }
    };

    renderChart();
  }, [chart]);

  return (
    <div 
      ref={containerRef} 
      className="w-full overflow-x-auto bg-white dark:bg-slate-800 p-4 rounded-lg shadow-inner min-h-[300px] flex items-center justify-center"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
};