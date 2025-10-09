---
title: Using Docker
tags: devops 
date: 2025-10-04
aliases: 
permalink: 
enableToc:
---
So... yeah

---


Ok, well, docker is useful, but for a long time I didn't have any idea of how to use it. I just followed instructions of what I have to do, and as long it worked property, for me it's okay, but now, I just have and idea or how to do it by my own, and now I know how truly useful it actually is. 
So just as a quick explanation, this is how you can make your own docker container:

## How to setup a docker container from zero

```bash
docker --version
sudo systemctl start docker
sudo systemctl enable docker
```

### Dockerfile

```dockerfile
FROM node:lts-alpine3.22
RUN mkdir -p /opt/app
WORKDIR /opt/app
COPY package.json package-lock.json ./
RUN npm install
COPY src/ .
EXPOSE 3000
CMD [ "npm", "start"]
```

### Resumen de comandos

```bash
docker build -t docker_folder
docker images

docker run -p 3000:3000 docker_test

docker ps
```

```bash
docker stop container_id
docker rm container_id
```


![[image.png]]