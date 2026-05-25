const Page = () => {
  const horaAtual = new Intl.DateTimeFormat('pt-BR', {
    timeStyle: 'short', /*exibir apenas horas e minutos*/
    hour12: false /*exibir no formato 24 horas*/
  }).format()
  const boatarde = horaAtual >= '12:00' && horaAtual < '18:00' ? 'Boa tarde!' : 'Bom dia!'

  /*const horario = new Date().getHours()
  let saudacao = ' '
  if*(horario >= 0 && horario < 12){
    saudacao = 'Bom dia!'
  }elif (horario >= 12 && horario < 18){
    saudacao = 'Boa tarde!'
  }else{
    return
  }*/

  return (
    <div className="w-screen h-screen flex flex-col justify-center items-center
    text-white bg-gradient-to-r from-red-200 to-purple-950">

      <div className="text-9x1">{horaAtual}</div>
      <div className="text-5 font-bold">{boatarde}</div>



    </div>


  )
}
export default Page 