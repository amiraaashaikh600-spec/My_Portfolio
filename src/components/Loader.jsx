import { Html, useProgress } from '@react-three/drei'

const Loader = () => {
  const { progress } = useProgress()
  
  return (
    <Html center>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {/* Spinner */}
        <div style={{
          width: '60px',
          height: '60px',
          border: '5px solid rgba(255, 255, 255, 0.3)',
          borderTop: '5px solid #3498db',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        
        <p style={{ 
          color: '#f1f1f1', 
          fontSize: '16px', 
          fontWeight: '800', 
          marginTop: '15px',
          fontFamily: 'Arial, sans-serif'
        }}>
          {progress.toFixed(2)}%
        </p>
      </div>
      

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </Html>
  )
}

export default Loader