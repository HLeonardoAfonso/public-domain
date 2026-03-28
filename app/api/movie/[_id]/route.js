import { promises as fs } from 'fs';
import path from 'path';

export const GET = async (request, { params }) => {
    try {
        const filePath = path.join(process.cwd(), 'public', '1922.json');
        const fileContents = await fs.readFile(filePath, 'utf8');
        const movies = JSON.parse(fileContents);
        
        const { _id: id } = await params;
        const movie = movies.find(m => m.id === id);
        
        if (!movie) return new Response("Movie Not Found", { status: 404 });
        
        return new Response(JSON.stringify(movie), { status: 200 })

    } catch (error) {
        return new Response("Internal Server Error", { status: 500 });
    }
} 



// export async function DELETE(request) {
//     const id = request.nextUrl.searchParams.get("id");
//     await connectToMango();

//     await Movie.findByIdAndDelete(id);
//     return NextResponse.json({ message: "Movie Deleted"}, { status: 200 });
// }