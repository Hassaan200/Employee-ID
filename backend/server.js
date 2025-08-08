import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';

const app = express();

// these are middlewares
app.use(cors());
app.use(bodyParser.json()); // passing json data
app.use(express.json()); 

dotenv.config();

const PORT = process.env.PORT || 3000;

// sample data for authentication check
const sampleData = [
    { username: "hassan", password: "123456"},
    { username: "noman", password: "000000"},
];

// Main sign in route (simplified)

// app.post('/signIn', (req, res) => {
//     try {
//         const { username, password } = req.body;
        
//         // Validate input
//         if (!username || !password) {
//             return res.status(400).json({
//                 success: false, 
//                 message: 'Username and password are required'
//             });
//         }
        
//         // Find user
//         const user = sampleData.find(u => u.username === username && u.password === password);
        
//         if (user) {
//             return res.status(200).json({
//                 success: true, 
//                 userId: user.username, 
//                 message: 'Authenticated successfully'
//             });
//         } else {
//             return res.status(401).json({
//                 success: false, 
//                 message: 'Invalid username or password'
//             });
//         }
//     } catch (error) {
//         console.error('Error during sign-in:', error);
//         return res.status(500).json({
//             success: false, 
//             message: 'Internal server error'
//         });
//     }
// });

// this is for separate auth endpoint if needed

app.post('/api/auth/login', (req, res) => {
    try {
        const { username, password } = req.body;
        
        if (!username || !password) {
            return res.status(400).json({
                success: false, 
                message: 'Username and password are required'
            });
        }
        
        const user = sampleData.find(u => u.username === username && u.password === password);
        
        if (user) {
            return res.json({
                success: true, 
                userId: user.username, 
                message: 'Authenticated successfully'
            });
        } else {
            return res.status(401).json({
                success: false, 
                message: 'Invalid username or password'
            });
        }
    } catch (error) {
        console.error('Error in auth:', error);
        return res.status(500).json({
            success: false, 
            message: 'Internal server error'
        });
    }
});


// This is for api method 

app.post('/signIn', async(req, res)=>{
    const {username, password} = req.body
    try{
        const response = await axios.post('http://localhost:3000/api/auth/login', {
        username,
        password
        });

        if(response.data.success){
            return res.status(200).json({success: true, message: "Login successfully"})

        }
        else{
            return res.status(401).json({success: false, message: 'Invalid credentials'})
        }
    }catch(error){
        console.log(error.message)
        return res.status(500).json({success: false, message: "Internal server error"})
    }
})



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});