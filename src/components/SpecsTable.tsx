import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface SpecsTableProps {
  specifications: {
    display: any;
    processor: any;
    camera: any;
    physical: any;
    battery: any;
    connectivity: string[];
  };
}

const SpecsTable: React.FC<SpecsTableProps> = ({ specifications }) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const formatSpecValue = (value: any): string => {
    if (Array.isArray(value)) {
      return value.join(', ');
    }
    if (typeof value === 'object' && value !== null) {
      return Object.entries(value)
        .map(([key, val]) => `${key}: ${val}`)
        .join(' • ');
    }
    return String(value);
  };

  const specSections = [
    {
      id: 'display',
      title: 'Pantalla',
      icon: '📱',
      data: specifications.display,
      highlights: ['size', 'type', 'resolution']
    },
    {
      id: 'processor',
      title: 'Procesador',
      icon: '⚡',
      data: specifications.processor,
      highlights: ['chip', 'cpu']
    },
    {
      id: 'camera',
      title: 'Cámaras',
      icon: '📷',
      data: specifications.camera,
      highlights: ['main', 'ultra_wide', 'telephoto']
    },
    {
      id: 'physical',
      title: 'Diseño',
      icon: '📏',
      data: specifications.physical,
      highlights: ['dimensions', 'weight', 'material']
    },
    {
      id: 'battery',
      title: 'Batería',
      icon: '🔋',
      data: specifications.battery,
      highlights: ['video_playback', 'charging']
    },
    {
      id: 'connectivity',
      title: 'Conectividad',
      icon: '📶',
      data: specifications.connectivity,
      highlights: []
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm mb-8">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900">Especificaciones técnicas</h2>
      </div>

      <div className="divide-y divide-gray-200">
        {specSections.map((section) => (
          <div key={section.id} className="">
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full px-6 py-4 text-left hover:bg-gray-50 focus:outline-none focus:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{section.icon}</span>
                  <span className="text-lg font-semibold text-gray-900">{section.title}</span>
                </div>
                {expandedSection === section.id ? (
                  <ChevronUp className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </div>
            </button>

            {expandedSection === section.id && (
              <div className="px-6 pb-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  {Array.isArray(section.data) ? (
                    <div className="space-y-2">
                      {section.data.map((item, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(section.data).map(([key, value]) => {
                        const isHighlight = section.highlights.includes(key);
                        return (
                          <div key={key} className={`${isHighlight ? 'md:col-span-2' : ''}`}>
                            <div className="flex flex-col space-y-1">
                              <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                                {key.replace(/_/g, ' ')}
                              </span>
                              <span className={`text-gray-900 ${
                                isHighlight ? 'font-semibold text-lg' : ''
                              }`}>
                                {formatSpecValue(value)}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Specs Overview */}
      <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Especificaciones destacadas</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">6.3"</div>
            <div className="text-sm text-gray-600">Pantalla OLED</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">A18 Pro</div>
            <div className="text-sm text-gray-600">Chip</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">48MP</div>
            <div className="text-sm text-gray-600">Cámara principal</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">199g</div>
            <div className="text-sm text-gray-600">Peso</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecsTable;