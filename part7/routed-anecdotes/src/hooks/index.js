import { useCallback, useEffect, useState } from 'react'

const anecdotesUrl = 'http://localhost:3001/anecdotes'

export const useField = (type) => {
  const [value, setValue] = useState('')

  const onChange = (event) => {
    setValue(event.target.value)
  }

  const onReset = () => {
    setValue('')
  }

  return {
    type,
    value,
    onChange,
    onReset
  }
}

export const useReset = (resetFunctions) => {
  const resetAll = () => {
    resetFunctions.forEach(resetFunction => resetFunction())
  }

  return resetAll
}

export const useAnecdotes = () => {
  const [anecdotes, setAnecdotes] = useState([])

  const getAll = useCallback(async () => {
    const response = await fetch(anecdotesUrl)

    if (!response.ok) {
      throw new Error('Failed to fetch anecdotes')
    }

    const data = await response.json()
    setAnecdotes(data)
    return data
  }, [])

  const addAnecdote = async (anecdote) => {
    const response = await fetch(anecdotesUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(anecdote)
    })

    if (!response.ok) {
      throw new Error('Failed to create anecdote')
    }

    const data = await response.json()
    setAnecdotes(previous => [...previous, data])
    return data
  }

  useEffect(() => {
    getAll()
  }, [getAll])

  return {
    anecdotes,
    getAll,
    addAnecdote
  }
}