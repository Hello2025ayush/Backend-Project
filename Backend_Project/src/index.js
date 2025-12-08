// import dotenv from 'dotenv';


import dotenv from 'dotenv';

dotenv.config({
    path: './.env'       //-> wherever the env is stored (without this connection WILLLLL FAILLLLLLLL)
})

import mongoose from 'mongoose';
import connectDB from './db/db_connection.js';   // index.js is in src so from src where is the file "src == ."


connectDB();
