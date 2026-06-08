import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

const NewsBoard = ({category,searchType,query }) => {
  const [articles, setArticles] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const apiKey = import.meta.env.VITE_API_KEY;



  useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedQuery(query);
  }, 800);

  return () => clearTimeout(timer);
}, [query]);


  useEffect(() => {
    // To'g'ri URL - 'sources' emas, 'top-headlines'
    let url;
    switch(searchType){
      case 'category':
        url=`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`
        console.log('search type category')
        break
      case 'query':
        url=`https://newsapi.org/v2/everything?q=${debouncedQuery}&apiKey=${apiKey}`
        console.log('search type query')  
        break
      default:
        url=`https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`
        console.log('news us')
    }
    
    fetch(url)
      .then(response => response.json())  // .json() ni chaqir
      .then(data => {
        console.log(data);  // Debug uchun
        setArticles(data.articles || [])  // Agar articles bo'lmasa, bo'sh array
      })
      .catch(error => console.error('Error:', error));  // Xatolikni ushlash
  }, [category,searchType,debouncedQuery])  // apiKey dependency ga qo'shildi


  

  return (
    <div className='mt-5 pt-5'>
      <h2 className='text-center text-capitalize'> {query?query:(<span>USA {category}</span>)} News</h2>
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