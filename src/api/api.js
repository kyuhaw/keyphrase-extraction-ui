export const keyphrase_extraction = async (data) => {

  const result = await fetch('http://127.0.0.1:5005/keyphrase_extraction/5', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .catch(err => {
      console.log(err);
    })

  return result
}