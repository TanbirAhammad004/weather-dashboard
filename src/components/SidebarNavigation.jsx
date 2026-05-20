import { motion } from 'framer-motion';

const navItems = [
  { icon: '', label: 'Home' },
  { icon: '', label: 'Weather' },
  { icon: '', label: 'Map' },
  { icon: '', label: 'Forecast' },
  { icon: '', label: 'Settings' },
];

const SidebarNavigation = () => (
  <motion.div
    className="sidebar-nav"
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.45 }}
  >
    <div className="brand-panel">
      <div className="brand-mark">NG</div>
      <div>
        <p className="brand-title">NGJIJH</p>
        <p className="brand-sub">Weather Studio</p>
      </div>
    </div>

    <div className="nav-list">
      {navItems.map((item) => (
        <button key={item.label} className="nav-item" type="button">
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </button>
      ))}
    </div>
  </motion.div>
);

export default SidebarNavigation;
