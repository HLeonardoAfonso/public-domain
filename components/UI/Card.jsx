import Image from "next/image";

const MovieCard = ({ movie, onCardClick }) => {

    return (
        <div 
            key={movie.id} // Add a unique key prop here
            className="cursor-pointer" 
            onClick={() => onCardClick(movie)} // Trigger modal on click
        >
            {/* poster */}
            <img
                src={movie.poster}
                alt={movie.title}
                className=" h-[185px] sm:h-64 aspect-auto"
            />
    
            {/* lable */}
            <div className="py-2 flex flex-col ">
                <h2 className="font-jost  text-sm sm:text-lg text-white max-w-32 sm:max-w-44 sm:truncate flex-wrap">
                    {movie.title}
                </h2>
        
                <div className="flex justify-between items-center">
                    <p className=" font-jost  sm:text-lg text-sm text-gray-400 ">
                        {movie.year} | {movie.minutes} min
                    </p>
                    {movie.silent &&
                        <img
                            src="/silent.png"
                            alt="Silent Icon"
                            className=" h-[18px] sm:h-[23px] aspect-auto"
                        />
                    }
                </div>
            </div>
        </div>
    );
};

export default MovieCard