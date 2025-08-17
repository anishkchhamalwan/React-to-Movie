import MovieCard from "../components/MovieCard";
import { useState ,useEffect} from "react";
import "../css/Home.css";
import {searchMovies,getPopularMovies} from "../services/api"

function Home(){

    const [searchQuery,setSearchQuery] = useState("");
    const [movies,setMovies] = useState([]);
    const [error,setError] = useState(null);
    const [loading,setLoading] = useState(false);


    useEffect(() =>{
        const loadPopularMovies = async() =>{
            try{
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            }
            catch(e){
                console.log(e);
                setError("failed to load")
            }
            finally{
                setLoading(false);
            }
        }
        loadPopularMovies();
    }, [])

    // const movies = [
    //     {id:1,title :"The body", release_date: "2008"},
    //     {id:2,title :"The body 2", release_date: "2009"},
    //     {id:3,title :"The body 3", release_date: "2010",}
    // ];

    const handleSearch = async(e) =>{
        
        e.preventDefault();
        if(!searchQuery.trim) return ;
        if(loading ) return ;
        setLoading(true)

        try{
            const searchResults = await searchMovies(searchQuery)
            setMovies(searchResults)
            setError(null)
        }
        catch(e){
            console.log(e);
            setError("Failled to load")
        }
        finally{
            setLoading(false);
        }

        //setSearchQuery("")
    }

    return <div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input type = "text" placeholder="search for your movie...." className="search-input" 
                value={searchQuery}
                onChange={(e) =>setSearchQuery(e.target.value)}
            />
            <button className="search-button">search</button>
        </form>

        {error && <div>Error while Loading Moveis</div>}

        {loading ? 
            <div className="loading">Loading</div>:
            <div className="movies-grid">
            {movies.map(movie => movie.title.toLowerCase().startsWith(searchQuery) && (<MovieCard movie = {movie} key = {movie.id} ></MovieCard>)) }
            </div>    
        }
        
    </div>
}


export default Home;