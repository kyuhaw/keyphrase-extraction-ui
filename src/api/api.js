export const keyphrase_extraction = async (data) => {

  const result = await fetch('https://app-keyphrase.herokuapp.com/keyphrase_extraction/5', {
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

export const get_score_keyphrase = async (data) => {

  const result = await fetch('https://app-keyphrase.herokuapp.com/keyphrase_extraction/score/5/5', {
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