function PageState({ error, loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow p-6 text-slate-500">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-6">
        {error}
      </div>
    );
  }

  return null;
}

export default PageState;
