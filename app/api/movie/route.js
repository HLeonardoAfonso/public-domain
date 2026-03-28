import { promises as fs } from 'fs';
import path from 'path';

export const GET = async () => {
    try {
        const filePath = path.join(process.cwd(), 'public', '1922.json');
        const fileContents = await fs.readFile(filePath, 'utf8');
        const movieData = JSON.parse(fileContents);
        
        return new Response(JSON.stringify(movieData), { status: 200 })
    } catch (error) {
        return new Response("Failed to fetch movies", { status: 500 })
    }
} 

// export async function DELETE(request) {
//     const id = request.nextUrl.searchParams.get("id");
//     await connectToMango();
//     await Movie.findByIdAndDelete(id);
//     return NextResponse.json({ message: "Movie Deleted"}, { status: 200 });
// }