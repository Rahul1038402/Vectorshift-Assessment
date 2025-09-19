// draggableNode.js

export const DraggableNode = ({ type, label, icon }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={`draggable-node ${type}`}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      style={{
        cursor: 'grab',
        minWidth: '120px',
        height: '50px',
        display: 'flex',
        alignItems: 'center',
        borderRadius: '12px',
        backgroundColor: '#ffffff',
        border: '2px solid #e2e8f0',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: '8px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
        transition: 'all 0.2s ease',
        userSelect: 'none'
      }}
      draggable
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
        e.currentTarget.style.backgroundColor = '#8d5af42e'
        e.currentTarget.style.borderColor = '#8d5af4ff';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
        e.currentTarget.style.backgroundColor = '#ffffff'
        e.currentTarget.style.borderColor = '#e2e8f0';
      }}
    >
      <span style={{ fontSize: '20px' }}>{icon}</span>
      <span style={{
        color: '#374151',
        fontSize: '12px',
        fontWeight: '500'
      }}>
        {label}
      </span>
    </div>

  );
};
