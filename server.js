const express=require('express'),mongoose=require('mongoose'),app=express();
app.use(express.json());
app.use(express.static('public'));
mongoose.connect('mongodb://127.0.0.1:27017/PortfolioDB');
const Project=mongoose.model('Project',new mongoose.Schema({title:String,techStack:[String],githubLink:String,cgpa:Number}));
app.post('/api/projects',async(req,res)=>{try{const p=new Project(req.body);await p.save();res.status(201).json(p);}catch(e){res.status(400).send();}});
app.get('/api/projects',async(req,res)=>{res.json(await Project.find());});
app.listen(3000);
