import bcrypt from 'bcrypt';

const users: any = []; // This is just a placeholder. Replace with your actual database logic.
export const register: any = async (req: any, res: any) => {
    try{
        const {username, email, password} = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        users.push({ username, email, password: hashedPassword }); // Replace with actual database save logic
        // Save the user to the database (this is just a placeholder, implement your own logic)
        // const newUser = await User.create({ username, email, password: hashedPassword });
        res.status(201).json({ message: 'User registered successfully!', data: { username, email } });
    } catch(err: any) {
        res.status(500).json({ message: 'Error registering user', error: err.message });
    }
}


export const login = async (req: any, res: any) => {
    try {
        const { email, password } = req.body;
        const user = users.find((u: { email: any; }) => u.email === email); // Replace with actual database query
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }   
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid password' });
        }   
        // Generate a token (this is just a placeholder, implement your own logic)
        // const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.status(200).json({ message: 'Login successful!', data: { email } });
    } catch (err: any) {
        res.status(500).json({ message: 'Error logging in', error: err.message });
    }
}
