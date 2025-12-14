import React from "react";
import { useLocation, Link } from "react-router-dom";


export default function ResultPage() {
const { state } = useLocation();
return (
<div style={{ padding: 20 }}>
<h3>Form Details</h3>
<pre>{JSON.stringify(state, null, 2)}</pre>
<Link to="/">Back</Link>
</div>
);
}