import { useState } from 'react'

function Square({ value, onSquareClick }) {
  return (
    <button className='square' onClick={onSquareClick}>
      {value}
    </button>
  );
}

export default function Board() {

  const [squares, setSquares] = useState(Array(9).fill(null));
  // console.log('Array(9)', Array(9).fill(null))
  // Output: (9) [null, null, null, null, null, null, null, null, null]
  // membuat n array 9 elemen, lalu otomatis isi nilai awal-nya dengan null

  // Fitur Bergantian => apakah giliran berikutnya si x atau bukan?
  const [xIsNext, setXIsNext] = useState(true); // karena yang duluan main adalah X

  function handleSquareClick(i) {
    // perbaiki 1 elemen square yang bisa di-klik lebih dari sekali => X, O, X, O, dst
    if (squares[i] || calculateWinner(squares)) return; 
    // jadi kalau sudah ada isi-nya, keluar dari fungsi-nya, code bawah tidak perlu dijalankan
    // atau kalau sudah ada  pemenang-nya

    const nextSquares = squares.slice() // Immutability (tidak bisa diubah-ubah)
    // Array berikutnya
    // untuk membuat duplikat => array squares, kita slice
    // tidak pakai parameter, agar array-nya sama, jadi array sebelum dan setelah-nya sama
    // kalau dikasih parameter, kita bisa cacah array-nya atau kita iris array-nya
    // console.log(nextSquares);


    // if(xIsNext) {
    //   nextSquares[i] = 'X'; // ['X', null, null, null, null, null, null, null, null]
    // } else {
    //   nextSquares[i] = 'O';
    // }
    // nextSquares[i] => tombol mana yang lagi kita klik
    // ubah jadi satu baris saja pakai ternary:
    nextSquares[i] = xIsNext ? 'X' : 'O';
    setSquares(nextSquares);
    setXIsNext(!xIsNext); // tukar giliran
  }

  const winner = calculateWinner(squares);
  // console.log(winner); // jika belum ada pemenang maka Output false, jika sudah ada pemenang Output: X atau O
  let status = '';
  if(winner) {
    status = 'Winner: ' + winner;
  } else {
    status = 'Next Player: ' + (xIsNext ? 'X' : 'O');
  }

  return ( // kalau ada 2 div kita butuh <>
    <>
      <div className='status'>{status}</div>

      <div className='board'>
        <Square value={squares[0]} onSquareClick={() => handleSquareClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleSquareClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleSquareClick(2)} />
        <Square value={squares[3]} onSquareClick={() => handleSquareClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleSquareClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleSquareClick(5)} />
        <Square value={squares[6]} onSquareClick={() => handleSquareClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleSquareClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleSquareClick(8)} />
      </div>
    </>
  );
}

// Lifting State Up => 'memindahkan' state ke komponen di atasnya
// Saat ini, perubahan keadaan hanya diketahui oleh komponen <Square/>, board belum tahu jika terdapat perubahan
// pertanyaan:
// - fill itu metode array kah?
// kalau kirim parameter harus pakai arrow function, contoh: onSquareClick={() => handleSquareClick(8)}
// handleSquareClick(0) => menerima parameter sesuai dengan index-nya
// install React Developer Tools

function calculateWinner(squares) {
  const lines = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ];

  for (let i = 0; i < lines.length; i++) {
    // const a = lines[i][0]; // 0
    // const b = lines[i][1]; // 1
    // const c =  lines[i][2]; // 2
    // atau
    const [a,b,c] = lines[i];
    // ['X', 'X', 'X', 'O', 'O', null, null, null, null]
    if (squares[a] && squares[a] === squares[b] && squares[c]) return squares[a];
  }
  return false;
}