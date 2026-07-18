import { useEffect, useState } from 'react'
import style from './home.module.css'
export const Home = () =>{
    const [dados, setDados] = useState([])
    const [nome, setNome] = useState('MarcioAlex-x')

    const fetchData = async () =>{
        const res = await fetch(`https://api.github.com/users/${nome}`)
        const data = await res.json()
        setDados(data)
        console.log(data)
    }

    useEffect(()=>{
        fetchData()
    },[])
    
    return(
        <>
        <h1>{dados.login}</h1>
        <img src={dados.avatar_url} alt={`Imagem de ${dados.name}`} />
        <p>{dados.name}</p>
        </>
    )
}
