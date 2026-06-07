import React, { useEffect, useState } from 'react'
import NewItem from './NewItem';

const NewsBoard = ({category}) => {
  const [articles, setArticles] = useState([]);
  const apiKey = import.meta.env.VITE_API_KEY;

  useEffect(() => {
    // To'g'ri URL - 'sources' emas, 'top-headlines'
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`
    
    fetch(url)
      .then(response => response.json())  // .json() ni chaqir
      .then(data => {
        console.log(data);  // Debug uchun
        setArticles(data.articles || [])  // Agar articles bo'lmasa, bo'sh array
      })
      .catch(error => console.error('Xatolik:', error));  // Xatolikni ushlash
  }, [category])  // apiKey dependency ga qo'shildi

  return (
    <div className='my-5'>
      <h2 className='text-center'>Latest <span className='badge bg-danger'>News</span></h2>
      {articles.length === 0 ? (
        <p className='text-center'>Yuklanmoqda...</p>
      ) : (
        articles.map((news, index) => {
          return <NewItem 
            key={index} 
            title={news.title} 
            description={news.description} 
            src={news.urlToImage} 
            url={news.url}
          />
        })
      )}  
    </div>
  )
}

export default NewsBoard