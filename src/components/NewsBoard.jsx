import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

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
      .catch(error => console.error('Error:', error));  // Xatolikni ushlash
  }, [category])  // apiKey dependency ga qo'shildi

  return (
    <div className='mt-5 pt-5'>
      <h2 className='text-center'>USA {category} News</h2>
      <Grid container spacing={2}>
          {articles.length === 0 ? (
        <p className='text-center'>Loading...</p>
      ) : (
        articles.map((news, index) => {
          return <NewsItem 
            key={index} 
            title={news.title} 
            description={news.description} 
            src={news.urlToImage} 
            url={news.url}
          />
        })
      )}
      </Grid>
      </div>
  )
}

export default NewsBoard