import React from 'react';
import SmartSidebar from '../../components/SmartSidebar';
import { 
  Building2, Phone, MapPin, Award, ShieldCheck, Heart, 
  Sparkles, ExternalLink, Calendar, GraduationCap, ArrowLeft,
  BookOpen, Video, Bus, Palette, Users, Sun, CheckCircle2, Baby
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AboutUs: React.FC = () => {
  const navigate = useNavigate();

  const centers = [
    {
      name: 'Chinchwad Center',
      branch: 'Branch 1',
      address: 'RL-32, G Block, Near Sant Bahinabai Choudhary Zoo, Sambhajinagar, Chinchwad - 411019',
      phone: '+91 988 988 3033',
      color: '#2563EB',
      bgColor: '#EFF6FF',
      borderColor: '#DBEAFE'
    },
    {
      name: 'Chikhali Center',
      branch: 'Branch 2',
      address: 'Pingale Chowk, Behind Imperial Hospital, Next to Shine Square, Gat No-1227, Chikhali - 411062',
      phone: '+91 9970 841 748',
      color: '#D97706',
      bgColor: '#FFFBEB',
      borderColor: '#FDE68A'
    },
    {
      name: 'Dudulgaon Center',
      branch: 'Branch 3',
      address: 'Survey No 64, Near Manthan Building, S.P College Road, Dudulgaon - 412105',
      phone: '+91 9960 893 010',
      color: '#059669',
      bgColor: '#ECFDF5',
      borderColor: '#A7F3D0'
    }
  ];

  const pillars = [
    {
      title: 'Quality Educators',
      description: 'Expert, loving and well-trained teachers who understand early childhood development and nurture every child.',
      icon: Users,
      color: '#4F46E5',
      bg: '#EEF2FF',
      border: '#C7D2FE'
    },
    {
      title: 'Play to Learn',
      description: 'Activity-based experiential learning with international quality educational toys and multisensory learning aids.',
      icon: Sparkles,
      color: '#D97706',
      bg: '#FEF3C7',
      border: '#FDE68A'
    },
    {
      title: 'Safety & Security',
      description: 'Strict security protocols, sanitized classrooms, and real-time CCTV monitoring ensuring 100% peace of mind.',
      icon: ShieldCheck,
      color: '#059669',
      bg: '#ECFDF5',
      border: '#A7F3D0'
    },
    {
      title: 'Homelike Environment',
      description: 'Warm, compassionate and joyous atmosphere where kids feel welcomed, secure, and eager to explore every day.',
      icon: Heart,
      color: '#DC2626',
      bg: '#FEF2F2',
      border: '#FECACA'
    }
  ];

  const courses = [
    { grade: 'Daycare', desc: 'Caring hands nurturing young growing minds with love, nutrition and rest.', color: '#06B6D4', bg: '#ECFEFF' },
    { grade: 'Playgroup', desc: 'Fun-filled sensory activities spark curiosity, social bonding and joy.', color: '#EC4899', bg: '#FDF2F8' },
    { grade: 'Nursery', desc: 'Early learning foundation for curious little explorers with phonics and shapes.', color: '#10B981', bg: '#F0FDF4' },
    { grade: 'Junior KG', desc: 'Building writing, numeracy and conversational skills with engaging lessons and play.', color: '#F59E0B', bg: '#FFFBEB' },
    { grade: 'Senior KG', desc: 'Preparing confident, bright young minds for primary school success and beyond.', color: '#6366F1', bg: '#EEF2FF' }
  ];

  const facilities = [
    { title: 'Spacious Classrooms', desc: 'Child-friendly classrooms conducive to learning and creativity', icon: Building2, color: '#2563EB', bg: '#EFF6FF' },
    { title: 'Outdoor Play Area', desc: 'Large, safe outdoor space for motor skills & exploration', icon: Sun, color: '#D97706', bg: '#FEF3C7' },
    { title: 'Safe Transportation', desc: 'Reliable and secure transport services with trained attendants', icon: Bus, color: '#059669', bg: '#ECFDF5' },
    { title: 'Library & Reading Room', desc: 'Encouraging early literacy with illustrated picture books & stories', icon: BookOpen, color: '#7C3AED', bg: '#F5F3FF' },
    { title: 'Real-Time CCTV Cameras', desc: 'High-definition cameras providing safety and parent reassurance', icon: Video, color: '#DC2626', bg: '#FEF2F2' },
    { title: 'Indoor Play Zone', desc: 'Equipped with age-appropriate tactile toys and sensory puzzles', icon: Palette, color: '#0891B2', bg: '#ECFEFF' },
    { title: 'Field Visits & Tours', desc: 'Expanding learning beyond classroom walls with guided visits', icon: MapPin, color: '#4F46E5', bg: '#EEF2FF' },
    { title: 'Festival Celebrations', desc: 'Celebrating cultural traditions to instill joy, sharing and unity', icon: Award, color: '#EA580C', bg: '#FFF7ED' }
  ];

  return (
    <div className="dashboard-layout">
      <SmartSidebar />
      <main className="main-content" style={{ position: 'relative', zIndex: 10 }}>
        {/* Header */}
        <header className="header" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              onClick={() => navigate(-1)} 
              style={{ background: 'white', color: 'var(--text-main)', border: '1px solid #e5e7eb', padding: '0.5rem', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }} 
              title="Go Back"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="welcome-text">About EduNeev Kids Preschool</h1>
              <p className="date-text">Where Every Child Plays to Learn • Established 2013</p>
            </div>
          </div>
        </header>

        {/* Hero Card */}
        <div 
          className="glass-card" 
          style={{ 
            padding: '2.5rem 2rem', 
            borderRadius: '1.5rem', 
            background: 'linear-gradient(135deg, #FFFBEB 0%, #FFFFFF 100%)', 
            border: '2px solid #FCD34D',
            marginBottom: '2rem',
            boxShadow: '0 10px 25px -5px rgba(245, 158, 11, 0.1)'
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <img 
                src="/logopre.png" 
                alt="EduNeev Logo" 
                style={{ height: '90px', width: 'auto', borderRadius: '16px', border: '2px solid #FCD34D', padding: '4px', background: 'white' }} 
              />
              <div>
                <span style={{ background: '#FEF3C7', color: '#D97706', padding: '4px 12px', borderRadius: '99px', fontWeight: 800, fontSize: '0.85rem' }}>
                  ESTABLISHED SINCE 2013
                </span>
                <h2 style={{ fontSize: '2.2rem', color: '#78350F', margin: '0.4rem 0 0.2rem 0', fontWeight: 900 }}>
                  EduNeev Kids Preschool
                </h2>
                <p style={{ color: '#92400E', fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.4rem 0' }}>
                  Where Every Child Plays to Learn!
                </p>
                <p style={{ color: '#475569', fontSize: '0.95rem', margin: 0, maxWidth: '650px', lineHeight: 1.6 }}>
                  Welcome to Eduneev Kids Preschool! It's our passion to work with children in kindergarten. We provide a fun, safe learning environment where children learn through play with international-quality educational aids across Chinchwad, Chikhali & Dudulgaon.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a 
                href="https://eduneevkids.in/" 
                target="_blank" 
                rel="noreferrer"
                className="btn-kid"
                style={{ 
                  background: '#D97706', 
                  color: 'white', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  padding: '0.75rem 1.25rem',
                  borderRadius: '0.75rem',
                  textDecoration: 'none',
                  fontWeight: 800,
                  boxShadow: '0 4px 12px rgba(217, 119, 6, 0.25)'
                }}
              >
                <ExternalLink size={18} />
                Visit eduneevkids.in
              </a>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
          <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '1rem', borderLeft: '5px solid #2563EB', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: '#EFF6FF', color: '#2563EB', padding: '0.9rem', borderRadius: '1rem' }}>
              <Building2 size={28} />
            </div>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#1E293B' }}>3</div>
              <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 600 }}>Preschool Centers</div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '1rem', borderLeft: '5px solid #D97706', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: '#FFFBEB', color: '#D97706', padding: '0.9rem', borderRadius: '1rem' }}>
              <Calendar size={28} />
            </div>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#1E293B' }}>12+</div>
              <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 600 }}>Years of Excellence</div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '1rem', borderLeft: '5px solid #059669', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: '#ECFDF5', color: '#059669', padding: '0.9rem', borderRadius: '1rem' }}>
              <GraduationCap size={28} />
            </div>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#1E293B' }}>5</div>
              <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 600 }}>Core Programs</div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '1rem', borderLeft: '5px solid #9333EA', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: '#F3E8FF', color: '#9333EA', padding: '0.9rem', borderRadius: '1rem' }}>
              <ShieldCheck size={28} />
            </div>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#1E293B' }}>100%</div>
              <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 600 }}>Real-Time CCTV Secured</div>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars Section */}
        <h2 style={{ fontSize: '1.4rem', color: '#1E293B', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={22} color="#D97706" />
          Our Core Educational Pillars
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
          {pillars.map((p, idx) => {
            const IconComponent = p.icon;
            return (
              <div 
                key={idx} 
                className="glass-card" 
                style={{ 
                  padding: '1.5rem', 
                  borderRadius: '1.25rem', 
                  border: `1.5px solid ${p.border}`,
                  background: 'white'
                }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: p.bg, color: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  <IconComponent size={24} />
                </div>
                <h3 style={{ fontSize: '1.15rem', color: '#0F172A', fontWeight: 800, margin: '0 0 0.5rem 0' }}>{p.title}</h3>
                <p style={{ fontSize: '0.875rem', color: '#64748B', margin: 0, lineHeight: 1.6 }}>{p.description}</p>
              </div>
            );
          })}
        </div>

        {/* Academic Programs Row */}
        <h2 style={{ fontSize: '1.4rem', color: '#1E293B', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <GraduationCap size={22} color="#4F46E5" />
          Programs & Courses Offered
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2.25rem' }}>
          {courses.map((c, i) => (
            <div 
              key={i} 
              className="glass-card" 
              style={{ 
                padding: '1.25rem', 
                borderRadius: '1rem', 
                borderTop: `4px solid ${c.color}`,
                background: 'white'
              }}
            >
              <div style={{ fontWeight: 800, color: c.color, fontSize: '1.1rem', marginBottom: '0.4rem' }}>
                {c.grade}
              </div>
              <p style={{ fontSize: '0.85rem', color: '#475569', margin: 0, lineHeight: 1.5 }}>
                {c.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Preschool Centers Section */}
        <h2 style={{ fontSize: '1.4rem', color: '#1E293B', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Building2 size={22} color="#2563EB" />
          Our Preschool Centers (PCMC Pune)
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2.25rem' }}>
          {centers.map((c, index) => (
            <div 
              key={index}
              className="glass-card"
              style={{
                padding: '1.75rem',
                borderRadius: '1.25rem',
                border: `2px solid ${c.borderColor}`,
                background: 'white'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: c.color, background: c.bgColor, padding: '4px 10px', borderRadius: '12px' }}>
                  {c.branch}
                </span>
              </div>
              <h3 style={{ fontSize: '1.3rem', color: '#1E293B', marginBottom: '0.6rem', fontWeight: 800 }}>{c.name}</h3>
              <p style={{ color: '#475569', fontSize: '0.88rem', lineHeight: '1.6', marginBottom: '1.25rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <MapPin size={18} style={{ flexShrink: 0, marginTop: '2px', color: c.color }} />
                {c.address}
              </p>
              <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={18} color={c.color} />
                <a href={`tel:${c.phone.replace(/[^0-9]/g, '')}`} style={{ fontSize: '1.05rem', fontWeight: 800, color: c.color, textDecoration: 'none' }}>
                  {c.phone}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* School Facilities at Eduneev */}
        <h2 style={{ fontSize: '1.4rem', color: '#1E293B', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Award size={22} color="#D97706" />
          School Facilities at Eduneev Kids Preschool
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          {facilities.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div key={idx} className="glass-card" style={{ padding: '1.1rem 1.25rem', borderRadius: '1rem', display: 'flex', alignItems: 'flex-start', gap: '0.85rem', background: 'white' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: item.bg, color: item.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <IconComp size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, color: '#1E293B', fontSize: '0.95rem', marginBottom: '2px' }}>{item.title}</div>
                  <div style={{ fontSize: '0.825rem', color: '#64748B', lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default AboutUs;
