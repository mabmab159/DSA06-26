package com.cibertec.semana3.configuration.security;

import com.cibertec.semana3.models.UsuarioDTO;
import com.cibertec.semana3.models.UsuarioEntity;
import com.cibertec.semana3.repositories.IUsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService
        implements UserDetailsService {

    private final IUsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final ObjectMapper objectMapper;

    @Override
    public UserDetails loadUserByUsername(String username)
            throws UsernameNotFoundException {

        var usuario = usuarioRepository.findByUsername(username)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "Usuario no encontrado: " + username
                        )
                );

        return User.builder()
                .username(usuario.getUsername())
                .password(usuario.getPassword())
                .roles(usuario.getRole())
                .build();
    }

    public UsuarioDTO registrar(UsuarioDTO usuario) {

        usuario.setPassword(
                passwordEncoder.encode(usuario.getPassword())
        );

        return objectMapper.convertValue(
                usuarioRepository.save(objectMapper.convertValue(usuario, UsuarioEntity.class)),
                UsuarioDTO.class);
    }
}
