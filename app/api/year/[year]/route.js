import { promises as fs } from 'fs';
import path from 'path';

export const GET = async (request, { params }) => {
    try {
        const filePath = path.join(process.cwd(), 'public', '1922.json');
        const fileContents = await fs.readFile(filePath, 'utf8');
        const movies = JSON.parse(fileContents);
        
        const { year } = await params;
        const filteredMovies = movies.filter(movie => movie.year.toString() === year);
        
        return new Response(JSON.stringify(filteredMovies), { status: 200 })

    } catch (error) {
        return new Response("Internal Server Error", { status: 500 });
    }
}
