var axios = require("axios").default;

const getOAuthToken = (code: string) => {

    var options = {
        method: 'POST',
        url: 'https://test1976.eu.auth0.com/oauth/token',
        data: {
            grant_type: 'authorization_code',
            client_id: process.env.OIDC_CLIENT_ID,
            client_secret: process.env.OIDC_SECRET,
            code: code,
            redirect_uri: 'https://localhost:8084/callback'
        }
    };

    return axios.request(options).then(function (response) {
        return (response.data);
    }).catch(function (error) {
        console.error(error);
    });

}

export default getOAuthToken;