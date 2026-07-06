import React, { useState } from 'react';
import { Bed, MinusCircle, User, MoreHorizontal } from 'lucide-react';
import '../assets/style/Home.css';

const buttonData = [
  {
    id: 'sleep',
    label: 'Sleep',
    className: 'btn-sleep',
    icon: <Bed size={20} strokeWidth={2.2} />,
  },
  {
    id: 'dnd',
    label: 'Do Not Disturb',
    className: 'btn-dnd',
    icon: <MinusCircle size={20} strokeWidth={2.2} />,
  },
  {
    id: 'personal',
    label: 'Personal',
    className: 'btn-personal',
    icon: <User size={20} strokeWidth={2.2} />,
  },
];

export default function Home() {
  const [activeButton, setActiveButton] = useState('sleep');

  return (
    <div className={`scene-container theme-${activeButton}`}>
      <div className="perspective-wrapper">
        <div className="button-stack">
          {buttonData.map((btn) => {
            const isActive = activeButton === btn.id;
            return (
              <button
                key={btn.id}
                className={`liquid-btn ${btn.className} ${isActive ? 'active' : ''}`}
                onClick={() => setActiveButton(btn.id)}
              >
                {/* 3D Glass Layer with Liquid contained inside */}
                <div className="glass-base">
                  <div className="liquid-wave"></div>
                </div>
                
                {/* Underlying soft glow element */}
                <div className="glass-glow"></div>
                
                {/* Content Elements centered inside button */}
                <div className="btn-content">
                  <span className="btn-icon">{btn.icon}</span>
                  <span className="btn-text">{btn.label}</span>
                  <span className="btn-more">
                    <MoreHorizontal size={18} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}