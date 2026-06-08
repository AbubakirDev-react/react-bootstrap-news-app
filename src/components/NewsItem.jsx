import Card from '@mui/material/Card'
import CardMedia from '@mui/material/CardMedia'
import React from 'react'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import CardActions from '@mui/material/CardActions'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'

const NewsItem = ({title,description,src,url}) => {
  return (
<Grid size={{sm:6,md:4,lg:3,xl:2.4}} sx={{padding:'20px'}}>    
      <Card>
    <CardMedia sx={{height:200}} image={`${src}`} title={title} />
    <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {title.slice(0,50)}...
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {description?description.slice(0,100):null}
        </Typography>
      </CardContent>
      <CardActions>
        <a href={url}><Button size="small" variant='outlined'>Read More</Button></a>
      </CardActions>
</Card>
</Grid>
    
  )
}

export default NewsItem
