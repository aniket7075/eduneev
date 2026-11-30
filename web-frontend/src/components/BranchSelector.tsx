import React from 'react';
import { Building2, ChevronDown } from 'lucide-react';

interface BranchSelectorProps {
  value: string;
  onChange: (val: string) => void;
  branches: Array<{ id: string; name: string }>;
  isSuperAdmin: boolean;
  userBranch?: string;
  style?: React.CSSProperties;
}

export const BranchSelector: React.FC<BranchSelectorProps> = ({
  value,
  onChange,
  branches,
  isSuperAdmin,
  userBranch = 'Chinchwad Branch',
  style
}) => {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.55rem',
        background: '#FFFFFF',
        border: '1px solid #CBD5E1',
        borderRadius: '999px',
        padding: '0.42rem 0.95rem',
        boxShadow: '0 1px 3px rgba(15, 23, 42, 0.06)',
        transition: 'all 0.15s ease',
        ...style
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
        <Building2 size={16} color="#2563EB" />
        <span
          style={{
            fontSize: '0.7rem',
            fontWeight: 800,
            color: '#2563EB',
            background: '#EFF6FF',
            padding: '2px 7px',
            borderRadius: '5px',
            letterSpacing: '0.5px',
            textTransform: 'uppercase'
          }}
        >
          Branch
        </span>
      </div>

      {isSuperAdmin ? (
        <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            style={{
              appearance: 'none',
              WebkitAppearance: 'none',
              MozAppearance: 'none',
              border: 'none',
              background: 'transparent',
              fontWeight: 800,
              color: '#0F172A',
              fontSize: '0.85rem',
              paddingRight: '1.4rem',
              paddingLeft: '0.15rem',
              cursor: 'pointer',
              outline: 'none',
              lineHeight: 1.2
            }}
          >
            <option value="All">All Franchise Branches</option>
            {branches.length > 0 ? (
              branches.map((b) => (
                <option key={b.id} value={b.name}>
                  {b.name}
                </option>
              ))
            ) : (
              <option value="Chinchwad Branch">Chinchwad Branch</option>
            )}
          </select>
          <ChevronDown
            size={14}
            color="#64748B"
            style={{ position: 'absolute', right: '0', pointerEvents: 'none' }}
          />
        </div>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ fontWeight: 800, color: '#0F172A', fontSize: '0.85rem' }}>
            {value === 'All' ? userBranch : value}
          </span>
          <span
            style={{
              fontSize: '0.68rem',
              fontWeight: 700,
              color: '#059669',
              background: '#ECFDF5',
              border: '1px solid #A7F3D0',
              padding: '1px 6px',
              borderRadius: '4px'
            }}
          >
            My Campus
          </span>
        </div>
      )}
    </div>
  );
};

export default BranchSelector;
