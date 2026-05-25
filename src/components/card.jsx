
// function Card(props) {
//   return (
//     <div className="card">
//       <h2>{props.nama}</h2>
//       <p>Kelas: {props.kelas}</p>
//       <p>Hafalan: {props.hafalan}</p>
//     </div>
//   )
// }

export default Card

function Card(props) {
  return (
    <div style={{
      background: 'blue',
      color: 'white',
      padding: '20px',
      marginBottom: '20px',
      borderRadius: '20px'
    }}>
      <h2>{props.nama}</h2>
      <p>Kelas: {props.kelas}</p>
      <p>Hafalan: {props.hafalan}</p>
    </div>
  )
}

export default Card

// function Card(props) {
//   return (
//     <div style={{
//       backgroundColor: 'blue',
//       color: 'white',
//       padding: '20px',
//       width: '200px',
//       textAlign: 'center',
//       border: '2px solid black'
//     }}>
//       <h2>{props.nama}</h2>
//       <p>Kelas: {props.kelas}</p>
//       <p>Hafalan: {props.hafalan}</p>
//     </div>
//   )
// }

// export default Card