require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

const githubData = {
  
  "login": "anushkasinghchauhan",
  "id": 157805136,
  "node_id": "U_kgDOCWfqUA",
  "avatar_url": "https://avatars.githubusercontent.com/u/157805136?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/anushkasinghchauhan",
  "html_url": "https://github.com/anushkasinghchauhan",
  "followers_url": "https://api.github.com/users/anushkasinghchauhan/followers",
  "following_url": "https://api.github.com/users/anushkasinghchauhan/following{/other_user}",
  "gists_url": "https://api.github.com/users/anushkasinghchauhan/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/anushkasinghchauhan/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/anushkasinghchauhan/subscriptions",
  "organizations_url": "https://api.github.com/users/anushkasinghchauhan/orgs",
  "repos_url": "https://api.github.com/users/anushkasinghchauhan/repos",
  "events_url": "https://api.github.com/users/anushkasinghchauhan/events{/privacy}",
  "received_events_url": "https://api.github.com/users/anushkasinghchauhan/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Anushka Singh",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 28,
  "public_gists": 0,
  "followers": 1,
  "following": 1,
  "created_at": "2024-01-26T11:55:53Z",
  "updated_at": "2025-07-23T13:56:21Z"
}

app.get('/github', (req, res) => {
  res.json(githubData)
})

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req,res) => {
    res.send('anushkadotcom')
})

app.get('/login', (req,res) => {
    res.send("<h1>Please login at chair aur code</h1>")
})

app.get('/youtube', (req, res) => {
    res.send("<h2>chai aur code</h2>")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
