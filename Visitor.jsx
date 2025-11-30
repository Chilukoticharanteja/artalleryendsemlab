export default function Visitor() {
  return (
    <div>
      <h2>Visitor Mode</h2>
      <button onClick={() => alert('Welcome to a virtual tour!')}>Start Virtual Tour</button>
      <button onClick={() => alert('Purchase complete!')}>Purchase Artwork</button>
    </div>
  );
}
