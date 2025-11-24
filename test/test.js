const { default: AxiosDigestAuth } = require("../dist");
const { expect } = require('chai');

const PASSWORD = "passwd";
const USERNAME = "user";

describe("AxiosDigestAuth", function() {
  describe("request()", function() {
    it("should authenticate successfully", async function() {
      const digestAuth = new AxiosDigestAuth({
        password: PASSWORD,
        username: USERNAME
      });
      const res = await digestAuth.request({
        method: "GET",
        url: `https://httpbin.org/digest-auth/auth/${USERNAME}/${PASSWORD}`
      });
      expect(res.status).to.equal(200);
      expect(res.data).to.deep.equal({ authenticated: true, user: USERNAME } );
    });
    it("should fail authentication", async function() {
      const digestAuth = new AxiosDigestAuth({
        password: "some_password",
        username: "some_username"
      });
      const res = await digestAuth.request({
        method: "GET",
        url: `https://httpbin.org/digest-auth/auth/${USERNAME}/${PASSWORD}`
      }).catch(err=> expect(err.status).to.equal(401));
    });
  });
});
