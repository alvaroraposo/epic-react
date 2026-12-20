// Basic Forms
// http://localhost:3000/isolated/exercise/06.js

import * as React from 'react'

function UsernameForm({onSubmitUsername}) {
  // 🐨 add a submit event handler here (`handleSubmit`).
  // 💰 Make sure to accept the `event` as an argument and call
  // `event.preventDefault()` to prevent the default behavior of form submit
  // events (which refreshes the page).
  // 📜 https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
  //
  // 🐨 get the value from the username input (using whichever method
  // you prefer from the options mentioned in the instructions)
  // 💰 For example: event.target.elements[0].value
  // 🐨 Call `onSubmitUsername` with the value of the input
  // Solução do exercício 06:
  // function handleSubmit(event) {
  //   event.preventDefault()
  //   const username = event.target.elements.usernameInput.value
  //   onSubmitUsername(username)
  // }

  // 💯 Extra Credit 1: using refs
  // (React preenche inputRef.current com o nó DOM do input após renderizar)
  // const inputRef = React.useRef()
  //
  // function handleSubmit(event) {
  //   event.preventDefault()
  //   const username = inputRef.current.value
  //   onSubmitUsername(username)
  // }
  //
  // 💯 Extra Credit 2: Validate lower-case
  // (o estado guarda a mensagem de erro; null significa que está válido)
  // const [error, setError] = React.useState(null)
  //
  // function handleChange(event) {
  //   const {value} = event.target
  //   const isValid = value === value.toLowerCase()
  //   setError(isValid ? null : 'Username must be lower case')
  // }
  //
  // (JSX da versão do Extra Credit 2)
  // return (
  //   <form onSubmit={handleSubmit}>
  //     <div>
  //       <label htmlFor="usernameInput">Username:</label>
  //       <input
  //         ref={inputRef}
  //         id="usernameInput"
  //         type="text"
  //         onChange={handleChange}
  //       />
  //     </div>
  //     <div role="alert" style={{color: 'red'}}>
  //       {error}
  //     </div>
  //     <button disabled={Boolean(error)} type="submit">
  //       Submit
  //     </button>
  //   </form>
  // )

  // 💯 Extra Credit 3: Control the input value
  // (o input agora é controlado: seu valor vem sempre do estado `username`)
  const [username, setUsername] = React.useState('')

  function handleSubmit(event) {
    event.preventDefault()
    onSubmitUsername(username)
  }

  function handleChange(event) {
    setUsername(event.target.value.toLowerCase())
  }

  // 🐨 add the onSubmit handler to the <form> below

  // 🐨 make sure to associate the label to the input.
  // to do so, set the value of 'htmlFor' prop of the label to the id of input
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="usernameInput">Username:</label>
        <input
          id="usernameInput"
          type="text"
          value={username}
          onChange={handleChange}
        />
      </div>
      <button type="submit">Submit</button>
    </form>
  )
}

function App() {
  const onSubmitUsername = username => alert(`You entered: ${username}`)
  return <UsernameForm onSubmitUsername={onSubmitUsername} />
}

export default App
