package br.com.arkham.dto;

public class LoginResponse {

    private String token;
    private String login;
    private String perfil;

    public LoginResponse() {
    }

    public LoginResponse(
            String token,
            String login,
            String perfil
    ) {

        this.token = token;
        this.login = login;
        this.perfil = perfil;

    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getLogin() {
        return login;
    }

    public void setLogin(String login) {
        this.login = login;
    }

    public String getPerfil() {
        return perfil;
    }

    public void setPerfil(String perfil) {
        this.perfil = perfil;
    }

}