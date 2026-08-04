import { useState } from "react";

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

<input 
  value={email}
  onChange={(e)=>setEmail(e.target.value)}
  />