
import { useEffect, useState } from 'react'
import './App.css'
  
function App() {

  const [sequenceArray, setSequenceArray] = useState<{ id: number, num: undefined | number }[]>([])
  const [counter, setCounter] = useState(1)

  const handleChangeNumber = (id: number) => {
    const newSequenceArray = sequenceArray.map((sequence) => {
      if (sequence.id === id && typeof sequence.num !== "number") {
        let newCounter = counter + 1
        if (newCounter < 10) {
          setCounter(newCounter)
        }
        return {
          ...sequence,
          num: counter
        }
      } else {
        return sequence
      }
    })
    setSequenceArray(newSequenceArray)
  }

  const handleResetSequence = () => {
    const newSequenceArray = sequenceArray.map((sequence) => {
      return {
        ...sequence,
        num: undefined
      }
    })

    setSequenceArray(newSequenceArray)
    setCounter(1)
  }

  useEffect(() => {
    const intialState = Array(9).fill(0).map((_, index) => {
      return {
        id: index,
        num: undefined
      }
    })

    setSequenceArray(intialState)

  }, [])

  return (
    <>
      <div className='container'>
        <div className='view-container'>
          {
            sequenceArray.map((sequence) => {
              return <div className='view-box' onClick={() => handleChangeNumber(sequence.id)}>
                {sequence.num ?? ''}
              </div>
            })
          }
        </div>
        <button className='clear-btn' onClick={handleResetSequence}>Clear</button>
      </div>
    </>
  )
}

export default App
