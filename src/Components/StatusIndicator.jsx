import React, { useEffect, useState } from 'react'
import Header from './Header';


const StatusIndicator = () => {
  const [isonline, setIsOnline] = useState(navigator.onLine);

  useEffect(()=>{
    const handleOnline = () => setIsOnline(true);
    const handleOffline =() => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () =>{
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    }
    
  }, [])

  // return isonline;
  return (
    <>
      <span>{isonline ? '🟢 Online' : '🔴 Offline'}</span>
    </>
  )
}

export default StatusIndicator