import React, { useEffect, useState } from 'react'

export const First = () => {
    const [count,setCount] = useState(0)
    const [seconds, setSeconds] = useState(0)
    const [windowSize, setWindowSize] = useState(window.innerWidth)

    useEffect(() => {

         const handleResize = () => {
            setWindowSize(window.innerWidth)
        }

        window.addEventListener('resize', handleResize)

        const interval = setInterval(() => {
            setSeconds(prev => prev + 1)
        }, 1000)

        // return clearInterval(() => {interval})
        return () => {
            clearInterval(interval)
            window.removeEventListener('resize', handleResize)
        }

    }, [])

  return (
    <>
    <div>Timer: {seconds}</div>
    <div>Number Is: {count}</div>

    <div>Window Size Is: {windowSize}</div>
    <button type="button" onClick={() => setCount(count+1)}>Click Here</button>
    </>
  )
}
