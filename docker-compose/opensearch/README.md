# OpenSearch Docker Compose

- https://opensearch.org/docs/latest/
- https://opensearch.org/downloads.html
- https://github.com/opensearch-project/OpenSearch
- https://github.com/opensearch-project/OpenSearch-Dashboards
- https://opensearch.org/docs/latest/clients/logstash/index/

## docker-compose.yml 확인

elasticsearch 를 대체하는 opensearch, kibana 를 대체하는 opensearch-dashboards 그리고, logstash-oss-with-opensearch-output-plugin 의 도커 파일들을 하나로 묶어준다.

- OpenSearch (`opensearchproject/opensearch:2.15.0`, 컨테이너 `opensearch`, 포트 9200/9600): Data store and search engine
- OpenSearch Dashboards (`opensearchproject/opensearch-dashboards:2.15.0`, 컨테이너 `opensearch-dashboards`, 포트 5601): Search frontend and visualizations
- logstash-oss-with-opensearch-output-plugin (`8.9.0`, 컨테이너 `opensearch-logstash`, 포트 5001): real-time event processing engine

`docker-compose/elk` 의 Elasticsearch/Logstash/Kibana 와 같은 포트(9200, 5001, 5601)를 사용하므로 둘 중 하나만 실행한다.

## 구동 (OpenSearch, OpenSearch Dashboards, Logstash)

```
docker compose up -d
```

logstash 볼륨은 `${PWD}/logstash/...` 로 바인드되므로 이 디렉토리(`docker-compose/opensearch`)에서 실행한다.

## Logstash 확인

logstash 폴더의 config/logstash.yml 과 pipeline/logstash.conf 환경설정으로 구동된다.
logstash의 pipeline은 input, filter, output으로 구성된다.

- input: 마이크로서비스들로부터 log 이벤트들을 받는다
- filter: input으로 받은 이벤트들을 output으로 전송하기 전에 원하는 형태로 변형한다.
- output: OpenSearch 로 filtered 이벤트들을 전송한다.

logstash.conf 파일에 다음과 같이 input과 output pipeline을 정의한다.
tcp 5001 로 json 요청을 listen 하고 있다가, 이벤트를 수신하면 stdout으로 그대로 출력함과 동시에, opensearch로 "logstash-logs-%{+YYYY.MM.dd}" 를 인덱스 패턴으로 하여 전송한다.

```
# logstash.conf 파일

input {
  tcp {
    port => 5001
    codec => json
  }
}

output {

  stdout {}

  opensearch {
    hosts => ["https://opensearch:9200"]
    index => "logstash-logs-%{+YYYY.MM.dd}"
    user => "admin"
    password => "admin"
    ssl => true
    ssl_certificate_verification => false
  }
}
```

tcp 5001 포트가 listen 하고 있는지 확인한다.

```
# 연결상태 확인
nc -zv localhost 5001

# 포트 확인
lsof -i :5001
netstat -anv | grep 5001
```

5001 로 샘플로 작성된 json 파일을 전송해 본다.

```
nc localhost 5001 < send-message-sample.json
```

최종 30 라인을 실시간 로그를 확인할 수 있다.

```
docker logs --tail 30 -f opensearch-logstash

[2022-02-01T18:29:15,127][WARN ][deprecation.logstash.codecs.jsonlines][main][00782acb5a7f7800ad3abe3f3cdb9bd203d3700b30ede21cdfbfeb1247906e9a] Relying on default value of `pipeline.ecs_compatibility`, which may change in a future major release of Logstash. To avoid unexpected changes when upgrading Logstash, please explicitly declare your desired ECS Compatibility mode.
{
      "@version" => "1",
          "name" => "John",
    "@timestamp" => 2022-02-01T09:29:15.137Z,
          "port" => 59338,
           "age" => 30,
           "car" => nil,
          "host" => "gateway"
}
```

## OpenSearch Dashboards 확인

브라우저에서 다음 URL로 이동하여 admin / `OPENSEARCH_INITIAL_ADMIN_PASSWORD`(docker-compose.yml 의 값, `Egovframe123!`) 으로 접속한다.
(OpenSearch 2.12 이상은 초기 admin 비밀번호를 이 환경변수로 지정해야 한다. `logstash.conf` 의 opensearch output `user`/`password` 도 같은 계정으로 맞춰야 이벤트가 전송된다.)

```
http://localhost:5601/
```

- OpenSearch Dashboards > Discover 에서 확인할 수 있다.

## logstash.conf 변경 적용

logstash.conf를 변경한 후 적용하려면

```
docker stop opensearch-logstash
docker start opensearch-logstash

# 또는 restart
docker restart opensearch-logstash
```

## logstash 컨테이너 터미널 접속

```
docker exec -it opensearch-logstash /bin/bash 
```