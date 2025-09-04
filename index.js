const express = require ('express')
const app = express();
const port = 3000
const data = {
    movies: [
        {id: 301, title: "Inception", director: "Christoper Nolan", genre: "Science Fiction", release_year: "2010", runtime_min: "148", rating: "8.8"},
        {id: 302, title: "The Shawshank Redemtion", director: "Frank Darabont", genre: "Drama", release_year: "1944", runtime_min: "142", rating: "9.3"},
        {id: 303, title: "Pulp fiction", director: "Quentin Tarantino", genre: "Crime", release_year: "1994", runtime_min: "154", rating: "8.9"},
        {id: 304, title: "The Dark knight", director: "Christoper Nolan", genre: "Superhero", release_year: "2008", runtime_min: "152", rating: "9.0"},
        {id: 305, title: "Forest Gump", director: "Robert Zemeckis", genre: "Drama", release_year: "1994", runtime_min: "142", rating: "8.8"},
        {id: 306, title: "The Matrix", director: "Lana and Lilly Wachowski", genre: "Science Fiction", release_year: "1999", runtime_min: "136", rating: "8.7"},
        {id: 307, title: "Fight Club", director: "David Finder", genre:"Drama", release_year: "1999", runtime_min: "139", rating: "8.8"},
        {id: 308, title: "Intersller", director: "Christoper Nolan", genre: "Science Fiction", release_year: "2014", runtime_min: "169", rating: "8.7"},
        {id: 309, title: "inception", directo: "Martin Scorsese", genre: "Crime", release_year: "1990", runtime_min: "146", rating: "8.8"},
    ]
}
app.use(express.json());

app.get("api/developer" , (req, res) =>{
    res.status(200).json({Developer: "Zeus Jessie M. Ecleo"});
    });

    app.get("api/movies", (req, res) =>{
     res.status(200).json(data.movies);   
    });

    app.get("api/movies/genre/crime", (req, res) =>{
        const movie_title = data.movies.filter(
            (movietitle) => movietitle.movies
        )
        
    });