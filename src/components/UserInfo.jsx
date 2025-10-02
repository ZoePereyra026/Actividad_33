function UserInfo({ data }) {
  return (
    <div className="user-info">
      <h2>Información del Usuario</h2>
      {Object.entries(data).map(([key, value]) => (
        <p key={key}><strong>{key}:</strong> {value}</p>
      ))}
    </div>
  );
}

export default UserInfo;
