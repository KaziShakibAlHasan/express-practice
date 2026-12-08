import dotenv from 'dotenv'
import path from 'path';

dotenv.config({
    path: path.join(process.cwd(), '.env')
})

const config = {
    port: process.env.PORT,
    database_url: process.env.DATABASE_ULR as string,
    connection_string:process.env.CONNECTION_STRING as string    
}

export default config